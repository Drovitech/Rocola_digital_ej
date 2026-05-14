class Rocola {
    constructor(canciones, vecesNoRepetir = 2) {
  
      if (!Array.isArray(canciones) || canciones.length === 0) {
        throw new Error('Debes proporcionar una lista válida de canciones');
      }
  
      if (vecesNoRepetir >= canciones.length) {
        throw new Error(
          'vecesNoRepetir debe ser menor que la cantidad de canciones'
        );
      }
  
      this.cancionesDisponibles = [...canciones];
      this.historialReciente = [];
      this.vecesNoRepetir = vecesNoRepetir;
    }
  
    tocar() {
  
      // Validación de seguridad
      if (this.cancionesDisponibles.length === 0) {
        console.log('No hay canciones disponibles');
        return null;
      }
  
      // Índice aleatorio
      const indiceAleatorio = Math.floor(
        Math.random() * this.cancionesDisponibles.length
      );
  
      // Obtener canción
      const cancion =
        this.cancionesDisponibles[indiceAleatorio];
  
      // Mostrar canción actual
      console.log(`▶ Reproduciendo: ${cancion}`);
  
      // Guardar en historial
      this.historialReciente.push(cancion);
  
      // Eliminar temporalmente de disponibles
      this.cancionesDisponibles.splice(indiceAleatorio, 1);
  
      // Liberar canciones bloqueadas
      if (
        this.historialReciente.length >
        this.vecesNoRepetir
      ) {
  
        const cancionLiberada =
          this.historialReciente.shift();
  
        this.cancionesDisponibles.push(cancionLiberada);
      }
  
      return cancion;
    }
  
    mostrarEstado() {
      console.log('\n--- Estado de la Rocola ---');
  
      console.log(
        'Disponibles:',
        this.cancionesDisponibles
      );
  
      console.log(
        'Historial reciente:',
        this.historialReciente
      );
    }
  }
  
  // Uso
  
  const canciones = [
    'A Cruel Angel Thesis (Neon Genesis Evangelion)',
    'USSR Anthem',
    'Una vez en diciembre (Anastasia)',
    'Red Alert 3 Theme - Soviet March',
    'Gunyuu Shissou (Fate Stay Night)'
  ];
  
  const rocola = new Rocola(canciones, 2);
  
  rocola.tocar();
  rocola.tocar();
  rocola.tocar();
  rocola.tocar();
  rocola.tocar();
  rocola.tocar();
  
  rocola.mostrarEstado();

  console.log("NO son mis canciones, son nuestras canciones XD")