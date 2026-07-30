# Autenticación de Decap CMS en Cloudflare

## Estado del repositorio

El CMS funciona localmente con `local_backend: true` y `decap-server`. Para producción, `backend.name` está configurado como `git-gateway`, pero el inicio de sesión no funcionará hasta desplegar una capa de identidad compatible.

## Motivo

El backend directo `github` exige que cada editor tenga cuenta de GitHub y permiso de escritura. La decisión del proyecto es que el equipo de prensa acceda con credenciales institucionales convencionales y no tenga acceso al repositorio.

## Implementación recomendada

1. Desplegar un proveedor de identidad o GoTrue compatible.
2. Desplegar un Git Gateway propio con acceso restringido al repositorio privado.
3. Usar MFA obligatorio para publicadores.
4. Restringir `/admin/` mediante Cloudflare Access.
5. Mantener registro de inicios de sesión, publicaciones y cambios.
6. Probar borrador, revisión, publicación y reversión antes de dar acceso al equipo.

## Alternativa temporal

Durante la fase de desarrollo puede utilizarse el backend `github` con OAuth proxy y cuentas GitHub limitadas. No es la configuración editorial final.
