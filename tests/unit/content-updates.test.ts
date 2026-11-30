import { describe, expect, it } from "vitest";
import { applyContentUpdates, GROUP_COMPANIES, OFFICE_MAP_EMBED } from "../../prisma/content-updates";
import { db } from "@/lib/server/db";

const forgetApplied = () => db.setting.deleteMany({ where: { key: "contentUpdates" } });

describe("one-time content updates", () => {
  it("fills empty category photos, hides placeholder gallery slots and adds the photos once", async () => {
    await forgetApplied();
    await db.category.updateMany({ where: { slug: "alloy-steel" }, data: { imageKey: null } });
    await db.category.updateMany({ where: { slug: "cold-work-tool-steel" }, data: { imageKey: "admin-upload.png" } });
    await db.galleryItem.create({ data: { label: "Empty slot", shot: "x", imageKey: null } });
    await applyContentUpdates(db);
    await forgetApplied();
    await applyContentUpdates(db); // a second run must not duplicate anything

    const cat = (slug: string) => db.category.findFirstOrThrow({ where: { slug } });
    expect((await cat("alloy-steel")).imageKey).toBe("/photos/category-alloy-steel.webp");
    expect((await cat("cold-work-tool-steel")).imageKey).toBe("admin-upload.png"); // never overwritten
    expect(await db.galleryItem.count({ where: { imageKey: null, published: true } })).toBe(0);
    expect(await db.galleryItem.count({ where: { imageKey: "/photos/gallery-warehouse-plates.webp" } })).toBe(1);
    expect(await db.galleryItem.count({ where: { imageKey: "/photos/gallery-h13-blocks.webp" } })).toBe(1);
    expect((await db.service.findFirstOrThrow({ where: { slug: "bandsaw-cutting" } })).imageKeys[0]).toBeDefined();
  });

  it("sets the owners, the office map and the group companies", async () => {
    const contact = (await db.setting.findUniqueOrThrow({ where: { key: "contact" } })).value as Record<string, string>;
    expect(contact.contactName).toBe("Hemant Agrawal & Mitesh Agrawal");
    expect(contact.mapEmbedUrl).toBe(OFFICE_MAP_EMBED);
    expect((await db.setting.findUniqueOrThrow({ where: { key: "groupCompanies" } })).value).toEqual(GROUP_COMPANIES);
    expect(JSON.stringify((await db.setting.findUniqueOrThrow({ where: { key: "timeline" } })).value)).not.toContain("Bansal");
    expect(contact.clientsCount).toBe("1500+");
    expect(contact.millsHeading).toBe("Authorized stockist");
    expect((await db.partnerLogo.findMany({ where: { kind: "MILL" }, orderBy: { order: "asc" } })).map((m) => m.name)).toEqual([
      "NLMK Verona",
      "SeAH CSS",
      "Böhler Edelstahl",
      "Daido Steel",
      "Tiangong",
      "GMTC",
    ]);
  });

  it("corrects the owners' surname from Bansal to Agrawal and leaves other text alone", async () => {
    const contact = await db.setting.findUniqueOrThrow({ where: { key: "contact" } });
    await db.setting.update({ where: { key: "contact" }, data: { value: { ...(contact.value as object), contactName: "Hemant Bansal & Mitesh Bansal" } } });
    const timeline = await db.setting.findUniqueOrThrow({ where: { key: "timeline" } });
    const edited = [...(timeline.value as object[]), { year: "2030", title: "Edited", body: "Hemant Bansal opened a new branch. Staff note." }];
    await db.setting.update({ where: { key: "timeline" }, data: { value: edited } });
    await forgetApplied();
    await applyContentUpdates(db);
    const after = (await db.setting.findUniqueOrThrow({ where: { key: "contact" } })).value as Record<string, string>;
    expect(after.contactName).toBe("Hemant Agrawal & Mitesh Agrawal");
    const body = JSON.stringify((await db.setting.findUniqueOrThrow({ where: { key: "timeline" } })).value);
    expect(body).not.toContain("Bansal");
    expect(body).toContain("Hemant Agrawal opened a new branch. Staff note.");
    await db.setting.update({ where: { key: "timeline" }, data: { value: timeline.value as object[] } });
  });

  it("skips updates already applied, so later admin edits survive a redeploy", async () => {
    await db.category.updateMany({ where: { slug: "alloy-steel" }, data: { imageKey: null } });
    await applyContentUpdates(db);
    expect((await db.category.findFirstOrThrow({ where: { slug: "alloy-steel" } })).imageKey).toBeNull();
  });
});
