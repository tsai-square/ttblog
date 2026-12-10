-- TT's blog crochet comments
-- Run this script in Supabase SQL Editor.
create table if not exists public.crochet_comments (
  id uuid primary key default gen_random_uuid(),
  social_account text not null check (char_length(trim(social_account)) between 2 and 50),
  content text not null check (char_length(trim(content)) between 1 and 1000),
  created_at timestamptz not null default now()
);

alter table public.crochet_comments enable row level security;
grant select, insert on public.crochet_comments to anon, authenticated;

drop policy if exists "Anyone can read crochet comments" on public.crochet_comments;
create policy "Anyone can read crochet comments"
on public.crochet_comments for select to anon, authenticated
using (true);

drop policy if exists "Anyone can add crochet comments" on public.crochet_comments;
create policy "Anyone can add crochet comments"
on public.crochet_comments for insert to anon, authenticated
with check (
  char_length(trim(social_account)) between 2 and 50
  and char_length(trim(content)) between 1 and 1000
);

create or replace function public.moderate_crochet_comment()
returns trigger
language plpgsql
as $$
declare
  normalized text;
begin
  new.social_account := trim(new.social_account);
  new.content := trim(new.content);
  normalized := lower(new.content);

  -- Basic server-side blocklist for common abuse, threats and cyber-attack terms.
  -- Extend this list as moderation needs evolve.
  if normalized ~ '(去死|死全家|人身攻擊|垃圾人|廢物|婊子|賤人|白痴|智障|腦殘|操你|幹你|殺了你|弄死你|威脅|霸凌|羞辱|doxx|doxing|人肉搜索|肉搜|釣魚網站|木馬程式|勒索病毒|病毒程式|植入後門|竊取密碼|盜取帳號|破解帳號|暴力破解|sql[[:space:]_-]*injection|xss|csrf|rce|反向連線|遠端控制|ddos|dos[[:space:]_-]*attack|掃描漏洞|漏洞利用|exploit|payload|shellcode|keylogger|惡意程式|惡意軟體)' then
    raise exception '留言含有不允許的攻擊、威脅或人身攻擊內容，請修改後再送出。';
  end if;

  if char_length(new.content) < 1 or char_length(new.content) > 1000 then
    raise exception '留言長度需為 1 至 1000 字。';
  end if;
  return new;
end;
$$;

drop trigger if exists crochet_comments_moderation on public.crochet_comments;
create trigger crochet_comments_moderation
before insert on public.crochet_comments
for each row execute function public.moderate_crochet_comment();

create index if not exists crochet_comments_created_at_idx
on public.crochet_comments (created_at desc);
