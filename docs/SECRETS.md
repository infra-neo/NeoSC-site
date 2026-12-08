# Secretos y variables de entorno

Ningún secreto vive en el código. Define estas variables al levantar el backend (por ejemplo en un `.env` que no se versiona):

| Variable | Uso |
|---|---|
| `ADMIN_EMAIL` / `ADMIN_PASSWORD` | Cuenta de administrador inicial. Si no se define `ADMIN_PASSWORD`, no se crea la cuenta. |
| `DEMO_USER_PASSWORD` | Contraseña de los usuarios demo. Si no se define, no se crean. |
| `NEOSC_APP_PASSWORD` | Contraseña de los contenedores de aplicaciones. Si no se define, se genera una aleatoria al iniciar el proceso. |
| `LXD_CERT_PATH` / `LXD_KEY_PATH` | Ruta al certificado y clave cliente de LXD. Montarlos en tiempo de ejecución; no se versionan. |
| `OPENNEBULA_TOKEN`, `NETBIRD_CLOUD_TOKEN`, `ZITADEL_TOKEN` | Tokens de API para scripts y workflows de n8n. |
| `TEST_ADMIN_PASSWORD` / `TEST_USER_PASSWORD` | Credenciales para las pruebas automatizadas. |
| `REACT_APP_DEV_QUICK_LOGIN`, `REACT_APP_DEV_ADMIN_PASSWORD`, `REACT_APP_DEV_USER_PASSWORD` | Acceso rápido solo para desarrollo local en el frontend. No definir en producción. |

Si alguna vez se publicó un secreto en este repositorio, rótalo: borrarlo en un commit nuevo no lo elimina del historial.
