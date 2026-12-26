import { test } from "@cliffy/internal/testing/test";
import { assertEquals } from "@std/assert";
import { parseFlags } from "../../flags.ts";

for (
  const [input, expected] of [
    ["-nalice", { name: "alice" }],
    ["-nalice1", { name: "alice1" }],
    ["-p8080", { port: 8080 }],
    ["-xp8080", { extra: true, port: 8080 }],
    ["-xp=8080", { extra: true, port: 8080 }],
    ["-xna=b", { extra: true, name: "a=b" }],
  ] as const
) {
  test(`[flags] should parse attached value in ${input}`, () => {
    const { flags, unknown } = parseFlags([input], {
      flags: [
        { name: "extra", aliases: ["x"] },
        { name: "name", aliases: ["n"], type: "string" },
        { name: "port", aliases: ["p"], args: [{ type: "number" }] },
      ],
    });

    assertEquals(flags, expected);
    assertEquals(unknown, []);
  });
}
