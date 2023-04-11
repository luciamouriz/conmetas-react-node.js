import randomcolor from 'randomcolor';

export const months = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];
export const week = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado']
export const today = new Date()
export const dayToday = today.getDate();
export const monthToday = today.getMonth();
export const yearToday = today.getFullYear();
export const randomColor = randomcolor({
    luminosity: 'light',
    hue: 'random'
});
