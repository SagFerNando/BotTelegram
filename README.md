# 🤖 BotTelegram

Bot de Telegram para gestionar suscripciones, pagos y acceso a un canal privado premium.

## Requisitos

Antes de iniciar, necesitas:

- [Node.js](https://nodejs.org/) y npm.
- Un bot creado mediante [BotFather](https://t.me/BotFather).
- Un proyecto configurado en [Supabase](https://supabase.com/).
- Un canal privado de Telegram donde el bot tenga permisos de administrador.

## Instalación

**1. Clonar el repositorio**

```bash
git clone https://github.com/SagFerNando/BotTelegram.git
cd BotTelegram
```

**2. Instalar dependencias**

```bash
npm install
```

```bash
npm install telebot axios dotenv @supabase/supabase-js node-cron
```

**3. Configurar variables de entorno**

Crear un archivo `.env` en la raíz del proyecto:

```env
TELEGRAM_TOKEN=
ADMIN_ID=
PREMIUM_CHANNEL_ID=

PAYMENT_CARD=
PAYMENT_HOLDER=
PAYPAL_URL=

SUPABASE_URL=
SUPABASE_SERVICE_ROLE_KEY=
```

Completar cada variable con sus respectivos valores.

**4. Iniciar el bot**

```bash
npm start
```

Asegúrate de que `package.json` tenga configurado el siguiente script:

```json
"scripts": {
  "start": "node index.js"
}
```

## ¿Cómo utilizar el bot?

**Usuarios:**

- Iniciar una conversación con `/start`.
- Consultar las opciones de suscripción.
- Seleccionar un método de pago.
- Enviar el comprobante de pago.
- Esperar la aprobación del administrador.
- Utilizar el enlace de invitación para ingresar al canal.
- Renovar la suscripción antes de su vencimiento.

**Administrador:**

- Recibir y revisar los comprobantes enviados.
- Aprobar pagos mediante `/aprobar_ID`.
- Rechazar pagos mediante `/rechazar_ID`.
- Gestionar las solicitudes y renovaciones de los usuarios.

## Estructura del proyecto

```text
BotTelegram/
├── src/
│   ├── config/
│   ├── database/
│   ├── handlers/
│   ├── services/
│   └── utils/
├── .env
├── .env.example
├── .gitignore
├── index.js
├── package.json
└── package-lock.json
```

## Importante!

- No compartir ni subir el archivo `.env` al repositorio.
- No publicar el token de Telegram ni las credenciales de Supabase.
- El bot debe permanecer activo para atender las solicitudes y ejecutar sus tareas programadas.

---

**@username Bot Telegram**
