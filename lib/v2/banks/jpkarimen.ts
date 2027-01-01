import { registerBank, plainBank } from "../bank";
import bank from "@/data/v2/jpkarimen/questions.json";

registerBank("jpkarimen", plainBank([bank]));
