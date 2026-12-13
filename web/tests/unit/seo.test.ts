import {expect,test} from "vitest";
import { publicOrigin } from "../../src/lib/seo";

test("requiere activación explícita, HTTPS y producción",()=>{
  const sample="https://estudio.example";
  expect(publicOrigin(sample+"/","true","production")).toBe(sample);
  expect(publicOrigin(sample,"false","production")).toBeNull();
  expect(publicOrigin(sample,"true","development")).toBeNull();
  for (const url of ["","ruta","http://estudio.example","https://estudio.example/ficha","https://localhost:3000"]) {
    expect(publicOrigin(url,"true","production")).toBeNull();
  }
});
