const fs = require("fs");
const path = require("path");
const vm = require("vm");
const ts = require("typescript");

function loadTs(file) {
  const source = fs.readFileSync(file, "utf8");
  const output = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
  }).outputText;
  const module = { exports: {} };
  vm.runInNewContext(`(function(exports, require, module) { ${output} })(module.exports, require, module)`, { module, require });
  return module.exports;
}

function csv(value) {
  const text = value == null ? "" : typeof value === "string" ? value : JSON.stringify(value);
  return `"${text.replace(/"/g, '""')}"`;
}

function writeCsv(name, headers, rows) {
  const content = [headers, ...rows].map((row) => row.map(csv).join(",")).join("\n");
  fs.writeFileSync(path.join(outputDir, name), `\uFEFF${content}`);
}

const root = path.resolve(__dirname, "..");
const outputDir = path.join(root, "outputs", "database-import");
fs.mkdirSync(outputDir, { recursive: true });

const { productsList } = loadTs(path.join(root, "app/data/listProducts.ts"));
const { news } = loadTs(path.join(root, "app/data/news.ts"));
const { techniqueV2 } = loadTs(path.join(root, "app/data/techniqueV2.ts"));

writeCsv("categories.csv", ["id", "name", "slug", "description", "image_url", "status"], productsList.map((c) => [c.id, c.title || c.name, c.url, c.description, c.image, "active"]));
writeCsv("products.csv", ["id", "category_id", "name", "slug", "url", "short_description", "description_html", "price", "price_status", "stock_label", "image_url", "tags_json", "specs_json", "status"], productsList.flatMap((c) => c.products.map((p) => [p.id, c.id, p.title || p.name, String(p.url).split("/").pop(), p.url, p.shortDescription, p.description, null, "contact", p.stock, p.image, p.tags || [], p.specs || {}, "active"])));
writeCsv("product_images.csv", ["product_id", "sort_order", "image_url", "is_primary"], productsList.flatMap((c) => c.products.flatMap((p) => (p.gallery || [p.image]).map((image, index) => [p.id, index + 1, image, index === 0]))));
writeCsv("news.csv", ["id", "title", "published_at", "author", "views", "tags_json", "types_json", "origin", "banner_image", "banner_title", "banner_description_json", "content_json", "status"], news.map((n) => [n.id, n.title, n.time, n.writer, n.views, n.tag, n.type, n.origin, n.banner?.image, n.banner?.title, n.banner?.description, n.content, "published"]));
writeCsv("techniques.csv", ["id", "title", "published_at", "author", "views", "tags_json", "types_json", "origin", "banner_image", "banner_title", "banner_description_json", "content_json", "status"], techniqueV2.map((n) => [n.id, n.title, n.time, n.writer, n.views, n.tag, n.type, n.origin, n.banner?.image, n.banner?.title, n.banner?.description, n.content, "published"]));
writeCsv("customers_template.csv", ["customer_code", "customer_type", "name", "phone", "email", "address", "points", "tier", "status"], [["PL0001", "existing", "Cửa hàng Minh Phát", "0901234567", "", "Ninh Kiều, Cần Thơ", 1250, "Đại lý thân thiết", "active"]]);
writeCsv("orders_template.csv", ["order_code", "customer_code", "status", "subtotal", "shipping_fee", "points_used", "payment_method", "payment_status", "note", "created_at"], []);

console.log(`Exported static data to ${outputDir}`);
