-- 방명록 테이블. Neon 콘솔의 SQL Editor에서 한 번 실행한다. 여러 번 실행해도 괜찮다.
CREATE TABLE IF NOT EXISTS guestbook (
  id integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  message text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

-- 연속 작성을 막으려고 잠시만 쓴다. IP가 아니라 되돌리기 어렵게 변환한 값을 넣고, 글과 연결하지 않는다.
CREATE TABLE IF NOT EXISTS guestbook_writers (
  writer text PRIMARY KEY,
  written_at timestamptz NOT NULL DEFAULT now()
);
