-- Suporte a múltiplos idiomas de estudo (sempre ensinados a partir do português)
-- Idiomas: english (Inglês), spanish (Espanhol), french (Francês), mandarin (Mandarim)
-- 1) lessons.language: idioma ensinado pela lição (padrão: inglês)
-- 2) profiles.learning_language: idioma preferido do aluno (padrão: inglês)
-- 3) Trigger de cadastro lê `learning_language` dos metadados do usuário

-- 1) Idioma ensinado nas lições
ALTER TABLE public.lessons
  ADD COLUMN IF NOT EXISTS language TEXT NOT NULL DEFAULT 'english';

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1
    FROM pg_constraint
    WHERE conname = 'lessons_language_check'
      AND conrelid = 'public.lessons'::regclass
  ) THEN
    ALTER TABLE public.lessons
      ADD CONSTRAINT lessons_language_check
      CHECK (language IN ('english', 'spanish', 'french', 'mandarin'));
  END IF;
END
$$;

CREATE INDEX IF NOT EXISTS idx_lessons_language_published
  ON public.lessons(language, published);

COMMENT ON COLUMN public.lessons.language IS
  'Idioma ensinado pela lição: english, spanish, french ou mandarin (sempre a partir do português).';

-- 2) Idioma preferido do aluno
ALTER TABLE public.profiles
  ADD COLUMN IF NOT EXISTS learning_language TEXT NOT NULL DEFAULT 'english';

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1
    FROM pg_constraint
    WHERE conname = 'profiles_learning_language_check'
      AND conrelid = 'public.profiles'::regclass
  ) THEN
    ALTER TABLE public.profiles
      ADD CONSTRAINT profiles_learning_language_check
      CHECK (learning_language IN ('english', 'spanish', 'french', 'mandarin'));
  END IF;
END
$$;

COMMENT ON COLUMN public.profiles.learning_language IS
  'Idioma que o aluno está estudando: english, spanish, french ou mandarin.';

-- 3) Cadastro: usa o idioma escolhido no signup (options.data.learning_language), com fallback para inglês
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  requested_language TEXT;
BEGIN
  requested_language := COALESCE(
    NEW.raw_user_meta_data ->> 'learning_language',
    'english'
  );

  IF requested_language NOT IN ('english', 'spanish', 'french', 'mandarin') THEN
    requested_language := 'english';
  END IF;

  INSERT INTO public.profiles (id, name, email, role, learning_language)
  VALUES (
    NEW.id,
    COALESCE(
      NULLIF(TRIM(NEW.raw_user_meta_data ->> 'name'), ''),
      SPLIT_PART(COALESCE(NEW.email, ''), '@', 1)
    ),
    COALESCE(NEW.email, NEW.id::text || '@users.local'),
    'student',
    requested_language
  )
  ON CONFLICT (id) DO NOTHING;
  RETURN NEW;
END;
$$;

REVOKE ALL ON FUNCTION public.handle_new_user() FROM PUBLIC, anon, authenticated;
