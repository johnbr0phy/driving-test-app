import importlib.util as _u
import os as _os
_s = _u.spec_from_file_location("_tag", _os.path.join(_os.path.dirname(_os.path.realpath(__file__)), "_tag.py"))
_m = _u.module_from_spec(_s); _s.loader.exec_module(_m); T = _m.T
Q = [
("Rising wages raise firms' expenses and so their prices. What type of inflation is this?",
 "Cost-push",
 ["Demand-pull", "Hyperinflation", "Stagflation"],
 "Cost-push inflation comes from rising input costs such as wages. Demand-pull inflation comes from demand exceeding supply.", T("F180")),
("Coffee becomes much more expensive. What happens to demand for tea, a substitute?",
 "Demand for tea rises",
 ["Demand for tea falls", "Demand for tea is unchanged", "Tea's price falls at once"],
 "When a good's price rises, buyers switch to substitutes, so demand for the substitute rises. Demand for complements would fall.", T("F181")),
("In a PESTLE analysis, which category does a change in interest rates fall under?",
 "Economic",
 ["Political", "Social", "Legal"],
 "Interest rates and exchange rates are economic factors. Demographic change would be a social factor.", T("F183")),
("What causes a movement along a demand curve rather than a shift of the whole curve?",
 "Change in the good's own price",
 ["Change in consumer incomes", "Change in a substitute's price", "Change in consumer tastes"],
 "Only a change in the good's own price moves along the curve. Other market forces shift the whole curve.", T("F184")),
]
