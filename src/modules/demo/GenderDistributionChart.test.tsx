import {render,screen,cleanup} from "@testing-library/react";
import {afterEach,describe,it,expect} from "vitest";
import {GenderDistributionChart} from "./GenderDistributionChart";
afterEach(cleanup);
describe("aggregate demonstration donut",()=>{
 it("shows the total and both percentages",()=>{
  render(<GenderDistributionChart women={3} men={3} unspecified={0}/>);
  expect(screen.getByRole("img").getAttribute("aria-label")).toBe("Total: 6; Mulheres: 3 (50%); Homens: 3 (50%)");
  expect(screen.getAllByText("50%")).toHaveLength(2);
 });
 it("includes unspecified values and handles an empty sample",()=>{
  const {rerender}=render(<GenderDistributionChart women={1} men={2} unspecified={1}/>);
  expect(screen.getByText("Não indicado")).toBeTruthy();
  expect(screen.getByRole("img").getAttribute("aria-label")).toContain("Não indicado: 1 (25%)");
  rerender(<GenderDistributionChart women={0} men={0} unspecified={0}/>);
  expect(screen.getByText("Sem registos na amostra.")).toBeTruthy();
  expect(screen.getAllByText("0%")).toHaveLength(2);
 });
});
