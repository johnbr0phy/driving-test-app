import { registerBank, plainBank } from "../bank";
import bank from "@/data/v2/nccptcpt/questions.json";

registerBank("nccptcpt", plainBank([bank]));
