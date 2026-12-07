import { kafka, TOPIC_NAME } from './kafkaConfig.js';

const consumer = kafka.consumer({ groupId: 'kitchen-service-group' });

async function run() {
  await consumer.connect();
  await consumer.subscribe({ topic: TOPIC_NAME, fromBeginning: true });

  console.log('Kitchen Service');

  await consumer.run({
    eachMessage: async ({ partition, message }) => {
      const order = JSON.parse(message.value.toString());
      console.log(
        `[KITCHEN] Partition: ${partition} | Offset: ${message.offset} | Restaurant: ${order.restaurant_id} | Preparing: ${order.items.join(', ')} (Order #${order.order_id})`
      );
    }
  });
}

run().catch(console.error);