export const URL = "http://localhost:5000";
/* export const URL="http://www.conmetas.es"; */

export const months = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];
export const week = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado']
export const weekMobile = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vier', 'Sáb']
export const today = new Date()
export const dayToday = today.getDate();
export const monthToday = today.getMonth();
export const monthTodayN = Number(today.getMonth()) + 1;
export const yearToday = today.getFullYear();
export const dateString = today.toISOString().substr(0, 10);
export const urls = ["/", "/register", "/password"]
export const urlDownload = `${URL}/api/file/download/`
export const urlView = `${URL}/api/file/view/`
export const pathLongGoal = "long-goals";
export const pathLongGoalUser = "long-goals/user";
export const pathShortGoal = "short-goals";
export const pathShortGoalUser = "short-goals/user";
export const pathActivities = "activities";
export const pathActivitiesRef_Goal = "activities/ref_goal";
export const pathActivitiesUser = "activities/user";
export const pathUserLinksUser = "user-links/user";
export const pathUsers = "users";
export const pathLogin = "login";
export const pathUsersUser = "users/user";
export const pathUserEmail = "users/email";
export const pathUserLinks = "user-links";
export const pathUpload = "file/upload";
export const pathResendConfirmationEmail = "resend-confirmation-email";
export const pathRecoverPassword = "recover-password";
export const pathPanel = "panel-pics";


export const phraseMotivational = "Céntrate hacia donde quieres ir, no en lo que temes"

export const validateDate = (dateData) => {
    const [year, month, day] = dateData.split('-');
    const monthZero = parseInt(month, 10);
    return `${day} ${months[monthZero - 1]} ${year}`
}

export const validateNewDate = (dateData) => {
    const date = new Date(dateData.toString())
    return date;
}

export const downloadDocument = async (id) => {
    const downloadUrl = `${urlDownload}${id}`;
    // Crear un enlace temporal y simular un clic para iniciar la descarga
    const link = document.createElement('a');
    link.href = downloadUrl;
    link.click();
}

export const yearsDate = () => {
    const years = []
    for (let i = 0; i < 33; i++) {
        years[i] = 2023 + i
    }
    return years;
}