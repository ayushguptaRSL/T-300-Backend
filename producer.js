import { parseArgs } from 'node:util';
import { randomUUID } from 'node:crypto';
import { kafka, TOPIC_NAME } from './kafkaConfig.js';

const { values } = parseArgs({
  options: {
    restaurant: { type: 'string'},
    customer: { type: 'string' },
    items: { type: 'string'},
    status: { type: 'string', default: 'CREATED' }
  }
});

const producer = kafka.producer();

async function sendOrder() {
  await producer.connect();

  const orderEvent = {
    order_id: randomUUID().slice(0, 8),
    restaurant_id: values.restaurant,
    customer_name: values.customer,
    items: values.items.split(',').map((item) => item.trim()),
    order_time: new Date().toISOString(),
    order_status: values.status
  };

  const result = await producer.send({
    topic: TOPIC_NAME,
    messages: [{
        key: orderEvent.restaurant_id,
        value: JSON.stringify(orderEvent)
    }]
  });

  const { partition, baseOffset } = result[0];
  console.log(
    `[PRODUCER] Sent Order #${orderEvent.order_id} | Key: ${orderEvent.restaurant_id} | Partition: ${partition} | Offset: ${baseOffset}`
  );

  await producer.disconnect();
}

sendOrder().catch(console.error);