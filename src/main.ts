import { setupIonic } from "./lib/ionic";
import { mount } from "svelte";
import "./app.css";
import App from "./App.svelte";
import { initDB } from "./lib/db";

setupIonic(); // sets up ios/md mode detection + Ionic config

async function bootstrap() {
  await initDB(); // ✅ DB ready BEFORE UI

  mount(App, {
    target: document.getElementById("app")!,
  });
}

bootstrap();
