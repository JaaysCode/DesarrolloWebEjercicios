import { Component, inject } from '@angular/core';
import { Storage } from '../../../shared/services/storage';
import { Auth } from '../../../shared/services/auth';
import Swal from 'sweetalert2';
import { Router } from '@angular/router';
import { UserService } from '../../../shared/services/user-service';

@Component({
  selector: 'app-upload',
  imports: [],
  templateUrl: './upload.html',
  styleUrl: './upload.css',
})
export class Upload {
  storageService = inject(Storage);
  authService = inject(Auth);
  router = inject(Router);
  userService = inject(UserService);

  onUploadImage(event: Event) {
    const { username } = this.authService.getUserLogged();
    const target = event.target as HTMLInputElement;
    if (!target.files || target.files.length <= 0) {
      return;
    }
    const imageFile = target.files[0];
    
    // Mostrar alerta de carga
    Swal.fire({
      title: 'Subiendo imagen...',
      text: 'Por favor espere mientras se procesa su archivo',
      icon: 'info',
      showConfirmButton: false,
      allowOutsideClick: false,
      didOpen: () => {
        Swal.showLoading();
      }
    });
    
    console.log('1 - Llamar al servicio');
    this.storageService.uploadFile(imageFile, username).then((response) => {
      if (response && response.data) {
        const url = this.storageService.getImageUrl(response.data.fullPath);
        this.userService.saveImage(username, url);
        
        // Mostrar alerta de éxito
        Swal.fire({
          title: '¡Éxito!',
          text: 'La imagen se ha subido correctamente',
          icon: 'success',
          confirmButtonText: 'Aceptar'
        }).then(() => {
          this.router.navigate(['home']);
        });
      } else if (response && response.error) {
        // Mostrar alerta de error detallada
        Swal.fire({
          title: 'Error',
          text: 'No se pudo subir la imagen. Por favor, inténtalo de nuevo.',
          icon: 'error',
          confirmButtonText: 'Aceptar'
        }).then(() => {
          this.router.navigate(['home']);
        });
      }
    }).catch(error => {
      // Capturar errores inesperados
      console.error('Error al subir imagen:', error);
      Swal.fire({
        title: 'Error',
        text: 'Ocurrió un error inesperado al subir la imagen',
        icon: 'error',
        confirmButtonText: 'Aceptar'
      }).then(() => {
        this.router.navigate(['home']);
      });
    });
  }
}
