import { describe, expect, it } from "vitest";

import { mockProfile } from "../src/mocks/profile";

describe("公开个人资料", () => {
  it("提供真实头像资产、创作者定位、个人平台链接与联系方式", () => {
    expect(mockProfile.role).toBe("独立工具创作者 · 内容分享者");
    expect(mockProfile.email).toBe("eelex0324@gmail.com");
    expect(mockProfile.wechat).toBe("elx7788");
    expect(mockProfile.avatar).toEqual({
      src: "/ee1ex-github-avatar.png",
      alt: "Eelex 的 GitHub 头像",
    });
    expect(
      mockProfile.socialLinks.some(
        (item) =>
          item.kind === "link" &&
          item.href === "https://space.bilibili.com/26581522",
      ),
    ).toBe(true);
    expect(
      mockProfile.socialLinks.some(
        (item) =>
          item.kind === "link" &&
          item.href ===
            "https://www.xiaohongshu.com/user/profile/685bdeda0000000007031b81",
      ),
    ).toBe(true);
    expect(
      mockProfile.socialLinks.some(
        (item) => item.kind === "copy" && item.copyValue === "27251450556",
      ),
    ).toBe(true);
    expect(
      mockProfile.socialLinks.some(
        (item) =>
          item.kind === "copy" &&
          item.label === "微信（合作与产品咨询）" &&
          item.copyValue === "elx7788",
      ),
    ).toBe(true);
    expect(mockProfile.projects[0]?.href).toBe("https://github.com/Ee1ex");
    expect(mockProfile.feedback.href).toBe("https://github.com/Ee1ex");
  });
});
