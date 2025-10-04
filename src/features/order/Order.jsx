import OrderItem from './OrderItem';
import { useFetcher, useLoaderData } from 'react-router-dom';
import { getOrder } from '../../services/apiRestaurant';
import {
  calcMinutesLeft,
  formatCurrency,
  formatDate,
} from '../../utils/helpers';
import { useEffect, useRef, useState } from 'react';
import UpdateOrder from './UpdateOrder';

function Order() {
  const order = useLoaderData();
  const fetcher = useFetcher();

  useEffect(() => {
    if (!fetcher.data && fetcher.state === 'idle') fetcher.load('/menu');
  }, [fetcher]);

  const {
    id,
    status,
    priority,
    priorityPrice,
    orderPrice,
    estimatedDelivery,
    cart,
  } = order;

  const [mountMsLeft, setMountMsLeft] = useState(null);
  const [tick, setTick] = useState(0);
  const timerRef = useRef(null);

  useEffect(() => {
    setMountMsLeft(Math.max(0, new Date(estimatedDelivery) - Date.now()));
  }, [estimatedDelivery]);

  useEffect(() => {
    timerRef.current = setInterval(() => setTick((t) => t + 1), 1000);
    return () => clearInterval(timerRef.current);
  }, []);

  const deliveryIn = calcMinutesLeft(estimatedDelivery);
  const msLeftNow = Math.max(0, new Date(estimatedDelivery) - Date.now());

  useEffect(() => {
    if (msLeftNow <= 0 && timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  }, [msLeftNow]);

  const progressPercent =
    mountMsLeft && mountMsLeft > 0
      ? Math.min(
          100,
          Math.max(
            0,
            Math.round(((mountMsLeft - msLeftNow) / mountMsLeft) * 100),
          ),
        )
      : 100;

  return (
    <div className="space-y-8 px-4 py-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-xl font-semibold">Order #{id} status</h2>
        <div className="space-x-2">
          {priority && (
            <span className="bg-basil-600/50 text-basil-700 rounded-full px-3 py-1 text-sm font-semibold uppercase tracking-wide">
              Priority
            </span>
          )}
          <span className="rounded-full bg-green-100 px-3 py-1 text-sm font-semibold uppercase tracking-wide text-green-700">
            {status} order
          </span>
        </div>
      </div>

      <div className="rounded-lg border border-stone-200 bg-white px-6 py-5 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="font-medium">
            {deliveryIn >= 0
              ? `Only ${deliveryIn} minutes left 😃`
              : 'Order should have arrived'}
          </p>
          <p className="text-xs font-medium text-stone-500">
            (Estimated delivery: {formatDate(estimatedDelivery)})
          </p>
        </div>

        {deliveryIn >= 0 && (
          <div className="mt-4">
            <div className="h-2 w-full rounded-full bg-stone-200">
              <div
                className="h-2 rounded-full bg-green-500 transition-all"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
            <p className="mt-2 text-xs text-stone-500">
              Progress (auto-updating)
            </p>
          </div>
        )}
      </div>

      <ul className="grid gap-3">
        {cart.map((item) => (
          <OrderItem
            isLoadingIngredients={fetcher?.state === 'loading'}
            item={item}
            key={item.pizzaId}
            ingredients={
              fetcher?.data?.find((el) => el.id === item.pizzaId).ingredients ??
              []
            }
          />
        ))}
      </ul>

      <div className="space-y-2 rounded-lg border border-stone-200 bg-white px-6 py-5 shadow-sm">
        <p className="text-sm font-medium text-stone-600">
          Price pizza: {formatCurrency(orderPrice)}
        </p>
        {priority && (
          <p className="text-sm font-medium text-stone-600">
            Price priority: {formatCurrency(priorityPrice)}
          </p>
        )}
        <p className="font-bold">
          To pay on delivery: {formatCurrency(orderPrice + priorityPrice)}
        </p>
      </div>

      {!priority && <UpdateOrder order={order} />}
    </div>
  );
}

export async function loader({ params }) {
  const order = await getOrder(params.orderId);
  return order;
}

export default Order;
