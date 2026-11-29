import { registerBank, plainBank } from "../bank";
import bank from "@/data/v2/fmgadmin/questions.json";

registerBank("fmgadmin", plainBank([bank]));
