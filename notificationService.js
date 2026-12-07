import { kafka, TOPIC_NAME } from './kafkaConfig.js';

const consumer = kafka.consumer({ groupId: 'notification-service-group' });

async function run() {
  await consumer.connect();
  await consumer.subscribe({ topic: TOPIC_NAME, fromBeginning: true });

  console.log('Notification Service.');

  await consumer.run({
    eachMessage: async ({ partition, message }) => {
      const order = JSON.parse(message.value.toString());
      console.log(
        `[NOTIFICATION] Partition: ${partition} | Offset: ${message.offset} | Sending SMS to ${order.customer_name}: "Your order #${order.order_id} at ${order.restaurant_id} is ${order.order_status}!"`
      );
    }
  });
}

run().catch(console.error);