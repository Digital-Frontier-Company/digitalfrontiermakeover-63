// Tavus PAL deployment IDs are public configuration, not secrets.
export const TAVUS_DEPLOYMENT_ID = "9496e353-4256-4f91-8cd9-19163fee8490";
export const HOME_TAVUS_DEPLOYMENT_ID = "116cd196-37d6-478b-9a18-ad4cb5eee5a5";

export const TAVUS_OVERRIDE_CONFIG = JSON.stringify({
  customization: {
    style: { mode: "dark" },
    preview: {
      title: "Talk with Digital Frontier",
      description: "Have a live, face-to-face conversation about growing your business with AI.",
      btn_title: "Start a conversation",
    },
  },
});
