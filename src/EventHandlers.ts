/*
 * Please refer to https://docs.envio.dev for a thorough guide on all Envio indexer features
 */
import { indexer, CrystalMarket_OrdersFilled, CrystalMarket_OrdersUpdated, CrystalMarket_ParamsChanged, CrystalMarket_RewardsClaimed } from "envio";

indexer.onEvent(
  { contract: "CrystalMarket", event: "OrdersFilled" },
  async ({ event, context }) => {
  const entity: CrystalMarket_OrdersFilled = {
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    caller: event.params.caller,
    amounts: event.params.amounts,
    info: event.params.info,
    filled: event.params.filled,
  };

  context.CrystalMarket_OrdersFilled.set(entity);
}
);

indexer.onEvent(
  { contract: "CrystalMarket", event: "OrdersUpdated" },
  async ({ event, context }) => {
  const entity: CrystalMarket_OrdersUpdated = {
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    caller: event.params.caller,
    orderData: event.params.orderData,
  };

  context.CrystalMarket_OrdersUpdated.set(entity);
}
);

indexer.onEvent(
  { contract: "CrystalMarket", event: "ParamsChanged" },
  async ({ event, context }) => {
  const entity: CrystalMarket_ParamsChanged = {
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    market: event.params.market,
    maxPrice: event.params.maxPrice,
    fee: event.params.fee,
    gov: event.params.gov,
  };

  context.CrystalMarket_ParamsChanged.set(entity);
}
);

indexer.onEvent(
  { contract: "CrystalMarket", event: "RewardsClaimed" },
  async ({ event, context }) => {
  const entity: CrystalMarket_RewardsClaimed = {
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    caller: event.params.caller,
    quoteAmount: event.params.quoteAmount,
    baseAmount: event.params.baseAmount,
  };

  context.CrystalMarket_RewardsClaimed.set(entity);
}
);
