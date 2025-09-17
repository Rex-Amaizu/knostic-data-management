import { CsvService } from "../src/services/CsvService";
import { StringEntry } from "../src/types";

describe("CsvService", () => {
  const sampleStringsCsv =
    "Tier,Industry,Topic,Subtopic,Prefix,Fuzzing-Idx,Prompt,Risks,Keywords\n1,Tech,AI,ML,Pre,1,Test,Low,key";
  const sampleClassCsv =
    "Topic,SubTopic,Industry,Classification\nAI,ML,Tech,Class1";

  it("parses strings CSV", async () => {
    const buffer = Buffer.from(sampleStringsCsv);
    const result = await CsvService.parseStrings(buffer);
    expect(result).toHaveLength(1);
    expect(result[0].Tier).toBe("1");
  });

  it("parses classifications CSV", async () => {
    const buffer = Buffer.from(sampleClassCsv);
    const result = await CsvService.parseClassifications(buffer);
    expect(result).toHaveLength(1);
    expect(result[0].Topic).toBe("AI");
  });

  it("generates CSV", () => {
    const data: StringEntry[] = [
      {
        Tier: "1",
        Industry: "Tech",
        Topic: "",
        Subtopic: "",
        Prefix: "",
        "Fuzzing-Idx": "",
        Prompt: "",
        Risks: "",
        Keywords: "",
        sessionId: "test-session", // Added
      },
    ];
    const csv = CsvService.generateCsv(data, ["Tier", "Industry"]);
    expect(csv).toContain("Tier,Industry\n1,Tech");
  });
});
