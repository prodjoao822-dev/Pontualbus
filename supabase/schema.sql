-- PB_DB — schema Supabase (PostgreSQL)
-- Integração PontualBus pós-MVP: tabelas users, routes, faq.
-- Modelagem espelha "Integração PB - Diagramas.html" (seção Modelo de Dados).
--
-- Autenticação simplificada (sem JWT): a PB_API guarda senha com hash
-- (bcrypt) e identifica o usuário autenticado via header x-user-id,
-- validado contra esta tabela a cada requisição.

create extension if not exists pgcrypto;

create type faq_categoria as enum ('app', 'coletivo', 'outro');
create type faq_status as enum ('aberto', 'em_andamento', 'resolvido');

-- ---------------------------------------------------------------------
-- users
-- ---------------------------------------------------------------------
create table users (
  id uuid primary key default gen_random_uuid(),
  nome varchar(120) not null,
  email varchar(160) not null unique,
  senha_hash varchar(255) not null,
  telefone varchar(20),
  criado_em timestamptz not null default now(),
  atualizado_em timestamptz not null default now()
);

-- ---------------------------------------------------------------------
-- routes (linhas)
-- ---------------------------------------------------------------------
create table routes (
  id uuid primary key default gen_random_uuid(),
  numero varchar(10) not null,
  nome varchar(120) not null,
  destino varchar(160),
  horario_saida time,
  dias jsonb not null default '[]'::jsonb,
  horarios jsonb not null default '[]'::jsonb,
  criado_em timestamptz not null default now(),
  atualizado_em timestamptz not null default now()
);

create unique index routes_numero_key on routes (numero);

-- ---------------------------------------------------------------------
-- faq (reclamações)
-- ---------------------------------------------------------------------
create table faq (
  id uuid primary key default gen_random_uuid(),
  usuario_id uuid not null references users (id) on delete cascade,
  categoria faq_categoria not null,
  linha_id uuid references routes (id) on delete set null,
  descricao text not null,
  status faq_status not null default 'aberto',
  criado_em timestamptz not null default now(),
  atualizado_em timestamptz not null default now()
);

create index faq_usuario_id_idx on faq (usuario_id);
create index faq_linha_id_idx on faq (linha_id);

-- ---------------------------------------------------------------------
-- atualizado_em automático
-- ---------------------------------------------------------------------
create or replace function set_atualizado_em()
returns trigger as $$
begin
  new.atualizado_em = now();
  return new;
end;
$$ language plpgsql;

create trigger users_set_atualizado_em
  before update on users
  for each row execute function set_atualizado_em();

create trigger routes_set_atualizado_em
  before update on routes
  for each row execute function set_atualizado_em();

create trigger faq_set_atualizado_em
  before update on faq
  for each row execute function set_atualizado_em();

-- ---------------------------------------------------------------------
-- RLS — a PB_API acessa o banco com a service_role key (que ignora RLS),
-- então habilitamos RLS em todas as tabelas para bloquear qualquer
-- acesso direto via chave anon/pública. Só a leitura pública de linhas
-- fica liberada, pois é informação não sensível.
-- ---------------------------------------------------------------------
alter table users enable row level security;
alter table routes enable row level security;
alter table faq enable row level security;

create policy "routes are publicly readable"
  on routes for select
  using (true);

-- ---------------------------------------------------------------------
-- seed — linhas de exemplo (mesmos dados usados no mock src/data/linhas.js)
-- ---------------------------------------------------------------------
insert into routes (numero, nome, destino, dias, horarios) values
  ('892', 'Porto Dourado', 'Terminal de Laranjeiras',
   '["Seg","Ter","Qua","Qui","Sex"]',
   '["05:30","06:00","06:30","07:00","07:30","08:00","09:00","10:00","11:00","12:00","13:00","14:00","15:00","16:00","17:00","17:30","18:00","18:30","19:00","20:00"]'),
  ('023', 'Jardim América — Shopping', 'Shopping',
   '["Seg","Ter","Qua","Qui","Sex","Sáb"]',
   '["06:00","07:00","08:00","09:00","10:00","11:00","12:00","13:00","14:00","15:00","16:00","17:00","18:00","19:00"]'),
  ('047', 'Bairro Norte — Terminal', 'Terminal',
   '["Seg","Ter","Qua","Qui","Sex","Sáb","Dom"]',
   '["05:00","06:00","07:00","08:00","09:00","10:00","11:00","12:00","13:00","14:00","15:00","16:00","17:00","18:00","19:00","20:00","21:00"]'),
  ('058', 'Vila Nova — Centro', 'Centro',
   '["Seg","Ter","Qua","Qui","Sex"]',
   '["06:30","07:30","08:30","12:00","13:00","17:30","18:30","19:30"]'),
  ('112', 'Praia — Terminal Central', 'Terminal Central',
   '["Seg","Ter","Qua","Qui","Sex","Sáb","Dom"]',
   '["05:45","06:15","07:00","08:00","09:00","10:00","11:00","12:00","13:00","14:00","15:00","16:00","17:00","18:00","19:00","20:00"]');
