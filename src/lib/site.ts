// Coordonnées affichées sur le site (validées par Jonathan).
export const contact = {
  phoneDisplay: "06 95 07 29 94",
  phoneHref: "tel:+33695072994",
  whatsappHref:
    "https://wa.me/33695072994?text=" +
    encodeURIComponent("Bonjour, je souhaite devenir restaurant pilote TEMPO."),
  email: "jonathanjosediazvreys@gmail.com",
};

export const mailtoPilot = `mailto:${contact.email}?subject=${encodeURIComponent(
  "Devenir restaurant pilote TEMPO",
)}`;

export const PRIMARY_CTA = "Devenir restaurant pilote";
