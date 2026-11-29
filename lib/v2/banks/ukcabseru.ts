import { plainBank, registerBank } from "../bank";
import questions from "@/data/v2/ukcabseru/questions.json";

registerBank("ukcabseru", plainBank([questions]));
