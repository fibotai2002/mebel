import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Route for sending messages
  app.post("/api/contact", async (req, res) => {
    try {
      const { name, phone, message } = req.body;
      const botToken = process.env.TELEGRAM_BOT_TOKEN;
      const chatId = process.env.TELEGRAM_CHAT_ID;

      if (!botToken || !chatId) {
        return res.status(500).json({ error: "Telegram credentials not configured" });
      }

      const text = `📬 *Yangi Xabar*\n\n*Ism:* ${name}\n*Telefon:* ${phone}\n*Xabar:* ${message}`;

      const response = await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: chatId,
          text,
          parse_mode: "Markdown"
        })
      });

      if (!response.ok) {
        throw new Error("Failed to send message to Telegram");
      }

      res.json({ success: true });
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: "Internal server error" });
    }
  });

  // API Route for checkout
  app.post("/api/checkout", async (req, res) => {
    try {
      const { name, surname, phone, address, cart, total } = req.body;
      const botToken = process.env.TELEGRAM_BOT_TOKEN;
      const chatId = process.env.TELEGRAM_CHAT_ID;

      if (!botToken || !chatId) {
        return res.status(500).json({ error: "Telegram credentials not configured" });
      }

      let cartText = cart.map((item: any) => `- ${item.name} x${item.quantity} (${item.price * item.quantity} UZS)`).join('\n');

      const text = `🛍 *Yangi Buyurtma*\n\n*Haridor:* ${name} ${surname}\n*Telefon:* ${phone}\n*Manzil:* ${address}\n\n*Buyurtmalar:*\n${cartText}\n\n*Jami:* ${total} UZS`;

      const response = await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: chatId,
          text,
          parse_mode: "Markdown"
        })
      });

      if (!response.ok) {
        throw new Error("Failed to send order to Telegram");
      }

      res.json({ success: true });
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: "Internal server error" });
    }
  });


  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    // In Express v4 we use *
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
