document.addEventListener('DOMContentLoaded', () => {
    const profileCard = document.getElementById('profileCard');
    const profileName = document.getElementById('profileName');
    const profileRole = document.getElementById('profileRole');
    const profileImage = document.getElementById('profileImage');

    const updateNameBtn = document.getElementById('updatNameBtn');
    const updateRoleBtn = document.getElementById('updateRoleBtn');
    const toggleStatusBtn = document.getElementById('toggleStausBtn');
    const changeImageBtn = document.getElementById('changeImageBtn');

    updateNameBtn.addEventListener('click', () => {
        const newName = prompt("Enter a new name:");
        if (newName && newName.trim() !== '') {
            profileName.textContent = newName
        }
    });

    updateRoleBtn.addEventListener('click', () => {
        const newRole = prompt("Enter a new role:");
        if (newRole && newRole.trim() !== '') {
            profileRole.textContent = newRole;
        }
    });

    toggleStatusBtn.addEventListener('click', () => {
        profileCard.classList.toggle('active-status');
    });

    changeImageBtn.addEventListener('click', () => {
        const newImageUrl = prompt("Enter a new image URL:");
        if (newImageUrl && newImageUrl.trim() !== '') {
            profileImage.src = newImageUrl;
        }
    });
});