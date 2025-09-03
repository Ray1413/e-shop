import fs from "node:fs";
import openapiTS, { astToString } from "openapi-typescript";
import { openAPIRegistry } from "@/app";
import { openapiConfig } from "@/lib/utils/setupOpenapi";
import { OpenApiGeneratorV3, OpenApiGeneratorV31 } from "@asteasolutions/zod-to-openapi";

const generator = new OpenApiGeneratorV3(openAPIRegistry.definitions, {
  sortComponents: "alphabetically",
});

const folderPath = "../../packages/generated/api-product/openapi";
if (!fs.existsSync(folderPath)) {
  fs.mkdirSync(folderPath);
} else {
  fs.rmSync(folderPath, { recursive: true });
  fs.mkdirSync(folderPath);
}

const doc = generator.generateDocument(openapiConfig);
const docContent = JSON.stringify(doc, null, 2);
fs.writeFileSync("../../packages/generated/api-product/openapi/openapi-doc.json", docContent);

const ast = await openapiTS(docContent, { rootTypes: true, rootTypesNoSchemaPrefix: true });
const schemaContent = astToString(ast);
fs.writeFileSync("../../packages/generated/api-product/openapi/openapi-schema.ts", schemaContent);
