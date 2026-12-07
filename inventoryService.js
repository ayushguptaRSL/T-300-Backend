import { kafka, TOPIC_NAME } from './kafkaConfig.js';

const consumer = kafka.consumer({ groupId: 'inventory-service-group' });

async function run() {
  await consumer.connect();
  await consumer.subscribe({ topic: TOPIC_NAME, fromBeginning: true });

  console.log('Inventory Service');

  await consumer.run({
    eachMessage: async ({ partition, message }) => {
      const order = JSON.parse(message.value.toString());
      console.log(
        `[INVENTORY] Partition: ${partition} | Offset: ${message.offset} | Restaurant: ${order.restaurant_id} | Deducting stock for: ${order.items.join(', ')} (Order #${order.order_id})`
      );
    }
  });
}

run().catch(console.error);