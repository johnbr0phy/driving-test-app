import { registerBank, withStimuli } from "../bank";
import bank from "@/data/v2/toeicread/questions.json";

registerBank("toeicread", withStimuli([bank] as Parameters<typeof withStimuli>[0]));
