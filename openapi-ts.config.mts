import type { UserConfig } from "@hey-api/openapi-ts";

import { defineConfig } from "@hey-api/openapi-ts";

export default defineConfig(
  [
    {
      name: "icanhazdadjoke",
    },
    {
      name: "pelican",
    },
  ].map(
    ({ name }) =>
      ({
        input: {
          path: `./openapi/${name}.yaml`,
        },

        output: {
          fileName: {
            // Custom file name mappings
            name: (name) => {
              switch (name) {
                case "client":
                  return "clnt";
                case "zod":
                  return "schemas";
                default:
                  return name;
              }
            },

            // Don't add any suffix to generated files
            suffix: null,
          },

          // Don't generate index file
          indexFile: false,

          path: `./src/common/apis/${name}`,
        },

        parser: {
          filters: {
            // Exclude deprecated resources
            deprecated: false,

            // Exclude orphaned resources
            orphans: false,
          },
        },

        plugins: [
          // Generate types
          {
            $resolvers: {
              // Allow streams for binary strings, used by streamed bodies
              string: (ctx) =>
                ctx.schema.format === "binary"
                  ? ctx.$.type.or(
                      ctx.$.type("Blob"),
                      ctx.$.type("File"),
                      ctx.$.type("ReadableStream"),
                    )
                  : undefined,
            },

            definitions: {
              name: "{{name}}",
            },

            errors: {
              error: "{{name}}Error",
              name: "{{name}}Errors",
            },

            name: "@hey-api/typescript",

            requests: {
              name: "{{name}}Request",
            },

            responses: {
              name: "{{name}}Responses",
              response: "{{name}}Response",
            },
          },

          // Generate Zod schemas
          {
            $resolvers: {
              // Keep additional properties in objects that allow them
              object: (ctx) =>
                ctx.schema.properties &&
                ctx.schema.additionalProperties?.type === "unknown"
                  ? ctx
                      .$(ctx.plugin.imports.z)
                      .attr("looseObject")
                      .call(ctx.nodes.shape(ctx))
                  : undefined,

              // Accept any value for binary strings
              string: (ctx) =>
                ctx.schema.format === "binary"
                  ? ctx.$(ctx.plugin.imports.z).attr("unknown").call()
                  : undefined,

              validator: {
                // Skip headers in request validation
                request: (ctx) =>
                  ctx.operation.parameters?.header
                    ? ctx
                        .$(ctx.symbols.schema)
                        .attr("omit")
                        .call(
                          ctx.$.object().prop("headers", ctx.$.literal(true)),
                        )
                        .attr("parseAsync")
                        .call("data")
                        .await()
                        .return()
                    : undefined,
              },
            },

            // Use PascalCase for schema names
            case: "PascalCase",

            dates: {
              // Allow datetimes without timezone
              local: true,

              // Allow datetimes with offset timezone
              offset: true,
            },

            definitions: {
              name: "{{name}}Schema",
            },

            // Include metadata in schemas
            metadata: true,

            name: "zod",

            requests: {
              name: "{{name}}RequestSchema",

              // Generate request schemas
              shouldExtract: true,
            },

            responses: {
              name: "{{name}}ResponseSchema",
            },
          },

          // Generate Fetch API client
          {
            name: "@hey-api/client-fetch",
          },

          // Generate SDK
          {
            // Don't use generated client by default
            client: false,

            name: "@hey-api/sdk",

            // Generate instantiable SDK class
            operations: {
              container: "class",
              methods: "instance",
              strategy: "single",
            },

            // Use generated schemas for validation
            validator: true,
          },
        ],
      }) satisfies UserConfig,
  ),
);
