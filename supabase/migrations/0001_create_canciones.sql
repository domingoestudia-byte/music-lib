-- Migration 0001: Crear tabla canciones

CREATE TABLE IF NOT EXISTS public.canciones (
  id BIGINT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  titulo TEXT NOT NULL,
  artista TEXT NOT NULL,
  album TEXT NOT NULL DEFAULT 'Desconocido',
  genero TEXT NOT NULL DEFAULT 'Otro',
  imagen_url TEXT,
  duracion INTEGER,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE public.canciones ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Permitir lectura pública"
  ON public.canciones FOR SELECT
  USING (true);

CREATE POLICY "Permitir inserción pública"
  ON public.canciones FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Permitir actualización pública"
  ON public.canciones FOR UPDATE
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Permitir eliminación pública"
  ON public.canciones FOR DELETE
  USING (true);

CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS trigger_set_updated_at ON public.canciones;
CREATE TRIGGER trigger_set_updated_at
BEFORE UPDATE ON public.canciones
FOR EACH ROW
EXECUTE FUNCTION public.set_updated_at();
