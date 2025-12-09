import { capitalize } from "../utils/formatters";

describe("Formatters", () => {
  describe("capitalize", () => {
    it("deve capitalizar a primeira letra", () => {
      expect(capitalize("pokemon")).toBe("Pokemon");
    });

    it("deve retornar a string original se já capitalizada", () => {
      expect(capitalize("Pokemon")).toBe("Pokemon");
    });

    it("deve lidar com strings vazias", () => {
      expect(capitalize("")).toBe("");
    });
  });
});
