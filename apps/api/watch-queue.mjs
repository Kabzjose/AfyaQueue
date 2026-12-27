import { io } from 'socket.io-client';

const [token, facilityId] = process.argv.slice(2);
const socket = io('http://localhost:3000', { auth: { token, facilityId } });

socket.on('connect', () => console.log('Connected'));
socket.on('queue:updated', (data) => console.log('Queue changed', data));
socket.on('disconnect', (reason) => console.log('Disconnected:', reason));