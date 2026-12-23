// Contraseña compartida para todo el sitio (la ejecuta Cloudflare Pages antes de
// entregar cualquier archivo). El navegador pide usuario y contraseña: el usuario
// puede ser cualquiera (o quedar vacío); solo se revisa la contraseña.
//
// Para cambiarla sin tocar el código: en Cloudflare, proyecto occ-media →
// Settings → Variables and Secrets → agrega el secreto CLAVE y vuelve a publicar.
// Ojo: la clave inicial de abajo es visible para cualquiera que lea el repositorio.

const CLAVE_INICIAL = 'occ123'

type Contexto = {
  request: Request
  env: { CLAVE?: string }
  next: () => Promise<Response>
}

function leerClave(encabezado: string | null): string | null {
  if (!encabezado?.startsWith('Basic ')) return null
  try {
    const texto = atob(encabezado.slice('Basic '.length))
    const separador = texto.indexOf(':')
    return separador === -1 ? null : texto.slice(separador + 1)
  } catch {
    return null
  }
}

export async function onRequest({ request, env, next }: Contexto): Promise<Response> {
  const clave = env.CLAVE || CLAVE_INICIAL
  if (leerClave(request.headers.get('Authorization')) === clave) return next()

  return new Response('Se necesita la contraseña para entrar.', {
    status: 401,
    headers: {
      'WWW-Authenticate': 'Basic realm="Distrito Occidente", charset="UTF-8"',
      'Content-Type': 'text/plain; charset=utf-8',
    },
  })
}
