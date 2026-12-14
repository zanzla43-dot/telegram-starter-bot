// 
import { InlineKeyboard } from "grammy";

export function registerCommands(bot) {
  bot.command("start", (ctx) =>
    ctx.reply(
      "🕶️ CHARLIE HACKER\n\n" +
      "🟢 SYSTEM ONLINE\n" +
      "Welcome to the secret terminal.",
      {
        reply_markup: new InlineKeyboard()
          .text("SCAN SYSTEM", "scan")
          .row()
          .text("SYSTEM STATUS", "status")
      }
    )
  );

  bot.command("help", (ctx) =>
    ctx.reply(
      "/start - Start bot\n" +
      "/scan - Simulated system scan\n" +
      "/status - System status\n" +
      "/photo - Share a photo voluntarily"
    )
  );

  bot.command("scan", async (ctx) => {
    await ctx.reply("🔍 Initializing scan...");
    await ctx.reply("🟢 SCAN COMPLETE\nSimulation only.");
  });

  bot.command("status", (ctx) =>
    ctx.reply("🟢 CHARLIE HACKER IS ONLINE")
  );

  bot.command("photo", (ctx) =>
    ctx.reply("📸 Send a photo here if you want to share it.")
  );

  bot.callbackQuery("scan", async (ctx) => {
    await ctx.answerCallbackQuery();
    await ctx.reply("🔍 SCAN COMPLETE\nSimulation only.");
  });

  bot.callbackQuery("status", async (ctx) => {
    await ctx.answerCallbackQuery();
    await ctx.reply("🟢 SYSTEM ONLINE");
  });

  bot.on("message:photo", (ctx) =>
    ctx.reply("✅ Photo received successfully!")
  );
}
