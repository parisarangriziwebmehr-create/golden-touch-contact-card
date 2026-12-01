import { describe, expect, it } from "vitest";
import { CONTACT } from "@/lib/contact-details";

describe("Approved contact destinations", () => {
  it("uses the supplied mobile number", () => expect(CONTACT.mobile).toBe("+989125163626"));
  it("uses the supplied landline", () => expect(CONTACT.landline).toBe("02188305730"));
  it("uses the supplied email", () => expect(CONTACT.email).toBe("Info@ohanian.ir"));
  it("opens WhatsApp for the mobile number", () => expect(CONTACT.whatsapp).toBe("https://wa.me/989125163626"));
  it("uses the workshop Instagram", () => expect(CONTACT.workshopInstagram).toBe("https://www.instagram.com/ohaniangoldfactory/"));
  it("uses the gallery Instagram", () => expect(CONTACT.galleryInstagram).toBe("https://www.instagram.com/ohaniangold/?hl=en"));
  it("uses the supplied Pinterest profile", () => expect(CONTACT.pinterest).toBe("https://pin.it/7LocwA1v1"));
  it("uses the supplied YouTube link", () => expect(CONTACT.youtube).toBe("https://youtube.com/@ohaniangold?si=Z8VK_wmjPprrun-i"));
  it("uses the supplied LinkedIn post", () => expect(CONTACT.linkedin).toBe("https://www.linkedin.com/feed/update/activity:7399394793526571009"));
});