import assert from "assert";
import { 
  TestHelpers,
  CrystalMarket_OrdersFilled
} from "generated";
const { MockDb, CrystalMarket } = TestHelpers;

describe("CrystalMarket contract OrdersFilled event tests", () => {
  // Create mock db
  const mockDb = MockDb.createMockDb();

  // Creating mock for CrystalMarket contract OrdersFilled event
  const event = CrystalMarket.OrdersFilled.createMockEvent({/* It mocks event fields with default values. You can overwrite them if you need */});

  it("CrystalMarket_OrdersFilled is created correctly", async () => {
    // Processing the event
    const mockDbUpdated = await CrystalMarket.OrdersFilled.processEvent({
      event,
      mockDb,
    });

    // Getting the actual entity from the mock database
    let actualCrystalMarketOrdersFilled = mockDbUpdated.entities.CrystalMarket_OrdersFilled.get(
      `${event.chainId}_${event.block.number}_${event.logIndex}`
    );

    // Creating the expected entity
    const expectedCrystalMarketOrdersFilled: CrystalMarket_OrdersFilled = {
      id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
      caller: event.params.caller,
      amounts: event.params.amounts,
      info: event.params.info,
      filled: event.params.filled,
    };
    // Asserting that the entity in the mock database is the same as the expected entity
    assert.deepEqual(actualCrystalMarketOrdersFilled, expectedCrystalMarketOrdersFilled, "Actual CrystalMarketOrdersFilled should be the same as the expectedCrystalMarketOrdersFilled");
  });
});
