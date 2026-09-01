import { buildModule } from "@nomicfoundation/hardhat-ignition/modules";

export default buildModule("ChatappModule", (m) => {
  const chatapp = m.contract("ChatApp");

  return { chatapp };
});
