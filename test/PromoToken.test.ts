import { describe, it } from "node:test";        // ✅ import dari node:test
import assert from "node:assert/strict";          // ✅ bukan chai, tapi node built-in
import hre from "hardhat";

describe("PromoToken", function () {

  async function deployFixture() {
    const { viem, networkHelpers } = await hre.network.connect();
    const [owner, user1, user2] = await viem.getWalletClients();
    const publicClient = await viem.getPublicClient();
    const promoToken = await viem.deployContract("PromoToken");

    return { promoToken, owner, user1, user2, publicClient, networkHelpers };
  }

  it("Deploy dengan nama dan simbol yang benar", async function () {
    const { promoToken } = await deployFixture();

    const name   = await promoToken.read.name();
    const symbol = await promoToken.read.symbol();

    assert.equal(name, "PromoToken");
    assert.equal(symbol, "PROMO");
  });

  it("Owner mendapat 1 juta token awal", async function () {
    const { promoToken, owner } = await deployFixture();

    const balance = await promoToken.read.balanceOf([owner.account.address]);
    assert.equal(balance, 1_000_000n * 10n ** 18n);
  });

  it("User bisa klaim saat campaign aktif", async function () {
    const { promoToken, user1 } = await deployFixture();

    await promoToken.write.startCampaign(["Test Campaign", 7n]);
    await promoToken.write.claimReward([], { account: user1.account });

    const balance = await promoToken.read.balanceOf([user1.account.address]);
    assert.equal(balance, 100n * 10n ** 18n);
  });

  it("User tidak bisa klaim 2x", async function () {
    const { promoToken, user1 } = await deployFixture();

    await promoToken.write.startCampaign(["Test Campaign", 7n]);
    await promoToken.write.claimReward([], { account: user1.account });

    await assert.rejects(
      promoToken.write.claimReward([], { account: user1.account }),
      /Kamu sudah klaim reward!/
    );
  });

  it("Tidak bisa klaim jika campaign tidak aktif", async function () {
    const { promoToken, user1 } = await deployFixture();

    await assert.rejects(
      promoToken.write.claimReward([], { account: user1.account }),
      /Campaign tidak aktif/
    );
  });
});