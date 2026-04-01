import { useDispatch, useSelector } from "react-redux";
import type { StoreType } from "../redux/store";
import { updateField, saveToHistory, clearHistory } from "../redux/calculatorSlice";

const CarCalculator = () => {
  const dispatch = useDispatch();
  const car = useSelector((state: StoreType) => state.calculator);
  
  const currentYear = new Date().getFullYear();

  // Валидация
  const isYearValid = car.year > 1900 && car.year <= currentYear;

  const calculatePrice = () => {
    if (!isYearValid) return "0";
    const age = currentYear - car.year;
    const total = 20000 + (car.engineVolume * 2000) - (car.mileage * 0.05) - (age * 1000);
    return Math.max(total, 500).toLocaleString(); // Минимум $500
  };

  const currentPrice = calculatePrice();

  return (
    <div style={{ display: 'flex', gap: '40px', padding: '20px' }}>
      {/* Секция ввода */}
      <div style={{ flex: 1 }}>
        <h2>Калькулятор</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
          <label>
            Год выпуска: 
            <input 
              type="number" 
              style={{ borderColor: !isYearValid ? 'red' : '#ccc' }}
              value={car.year} 
              onChange={(e) => dispatch(updateField({ field: 'year', value: +e.target.value }))} 
            />
            {!isYearValid && <small style={{ color: 'red', display: 'block' }}>Введите год от 1901 до {currentYear}</small>}
          </label>

          <label>
            Пробег: 
            <input type="number" value={car.mileage} onChange={(e) => dispatch(updateField({ field: 'mileage', value: +e.target.value }))} />
          </label>

          <button 
            disabled={!isYearValid}
            onClick={() => dispatch(saveToHistory(currentPrice))}
            style={{ marginTop: '10px', cursor: isYearValid ? 'pointer' : 'not-allowed' }}
          >
            Сохранить расчет
          </button>
        </div>
        <h3>Текущая цена: ${currentPrice}</h3>
      </div>

      {/* Секция истории */}
      <div style={{ flex: 1, borderLeft: '1px solid #eee', paddingLeft: '20px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h3>История</h3>
          {car.history.length > 0 && <button onClick={() => dispatch(clearHistory())}>Очистить</button>}
        </div>
        
        {car.history.length === 0 ? <p>История пуста</p> : (
          <ul style={{ listStyle: 'none', padding: 0 }}>
            {car.history.map((item: { id: number; price: string; date: string }) => (
              <li key={item.id} style={{ marginBottom: '8px', fontSize: '14px' }}>
                <strong>${item.price}</strong> <span style={{ color: '#888' }}>в {item.date}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default CarCalculator;
