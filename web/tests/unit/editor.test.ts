import { expect, test } from "vitest";
import { editCatalog, newDraft, readCatalog } from "../../src/lib/editor";
import { publishedProjects } from "../../src/lib/catalog";
import source from "../../src/data/projects.json";
import demos from "../fixtures/demos.json";

const rows = readCatalog(JSON.stringify(source));
const item = {...newDraft(rows), title:"Casa Río Sur", text:"Estudio de fachada."};

test("reserva una parcela libre y conserva la ruta al editar",()=>{
  const created = editCatalog(rows,item);
  if (!created.success) throw created.error;
  const added = created.data.at(-1)!;
  expect(added.slug).toBe("casa-rio-sur");
  expect(rows.map(row=>row.plot)).not.toContainEqual(added.plot);
  const changed = editCatalog(created.data,{...added,title:"Otro título",plot:{x:77,y:77}});
  if (!changed.success) throw changed.error;
  expect(changed.data.at(-1)).toEqual({...added,title:"Otro título"});
});

test("impide demos, duplicados y obras públicas sin imágenes",()=>{
  expect(()=>readCatalog(JSON.stringify(demos))).toThrow();
  const duplicate = {...item,id:"another"};
  expect(editCatalog([{...item,slug:"casa-rio-sur"}],duplicate).success).toBe(false);
  expect(editCatalog(rows,{...item,status:"published"}).success).toBe(false);
});

test("retirar una obra conserva la parcela y la excluye del catálogo público",()=>{
  const result = editCatalog(rows,{...item,status:"published",assets:[
    {src:"/projects/casa-rio-sur/frente.webp",width:300,height:200,alt:"Vista de prueba"}
  ]});
  if (!result.success) throw result.error;
  expect(publishedProjects(result.data).find(p=>p.id===item.id)).toBeDefined();
  const withdrawn = editCatalog(result.data,item);
  if (!withdrawn.success) throw withdrawn.error;
  expect(publishedProjects(withdrawn.data).find(p=>p.id===item.id)).toBeUndefined();
  expect(withdrawn.data.at(-1)?.plot).toEqual(item.plot);
});
