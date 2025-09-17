import { ValidationService } from "../src/services/ValidationService";
import { StringEntry, ClassificationEntry } from "../src/types";

describe("ValidationService", () => {
  const validStrings: StringEntry[] = [
    {
      Tier: "1",
      Industry: "Tech",
      Topic: "AI",
      Subtopic: "ML",
      Prefix: "",
      "Fuzzing-Idx": "",
      Prompt: "",
      Risks: "",
      Keywords: "",
    },
  ];
  const validClass: ClassificationEntry[] = [
    { Topic: "AI", SubTopic: "ML", Industry: "Tech", Classification: "" },
  ];

  it("validates valid data", () => {
    const result = ValidationService.validateStrings(validStrings, validClass);
    expect(result.valid).toBe(true);
    expect(result.errors).toHaveLength(0);
  });

  it("detects invalid combo", () => {
    const invalidStrings: StringEntry[] = [
      { ...validStrings[0], Topic: "Invalid" },
    ];
    const result = ValidationService.validateStrings(
      invalidStrings,
      validClass
    );
    expect(result.valid).toBe(false);
    expect(result.errors).toHaveLength(1);
    expect(result.errors[0].message).toContain("Invalid");
  });
});
