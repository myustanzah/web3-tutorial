// import { buildModule } from "@nomicfoundation/hardhat-toolbox-viem";
import { buildModule } from "@nomicfoundation/hardhat-ignition/modules";

const PromoTokenModule = buildModule("PromoTokenModule", (m) => {
  // Deploy contract
  const promoToken = m.contract("PromoToken");

  // Langsung start campaign setelah deploy
  m.call(promoToken, "startCampaign", [
    "Selamat datang! Klaim 10 PROMO token gratis! 🎉",
    30n, // 30 hari — pakai BigInt literal untuk TypeScript strict
  ]);

  return { promoToken };
});

export default PromoTokenModule;