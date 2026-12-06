import { registerBank, plainBank } from "../bank";
import bank from "@/data/v2/awssap/questions.json";

registerBank("awssap", plainBank([bank]));
