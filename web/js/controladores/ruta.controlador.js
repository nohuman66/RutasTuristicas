app.controller("RutaControlador", function ($scope, $timeout, CiudadServicio, TipoServicio, RutaServicio, ParadaServicio) {
    $scope.ciudades = [];
    $scope.tipos = [];
    $scope.rutas = [];
    $scope.paradas = [];

    $scope.formRuta = {};
    $scope.formParada = {};
    $scope.mostrarFormRuta = false;
    $scope.mostrarFormParada = false;

    $scope.ciudadSeleccionada = null;
    $scope.rutaSeleccionada = null;

    let miMapa = null;
    let marcadores = [];
    let lineaRuta = null;

    $scope.inicializar = () => {
        CiudadServicio.listar().then(data => {
            $scope.ciudades = data.map(ciudadJson => new Ciudad(ciudadJson));
        });
        TipoServicio.listar().then(data => {
            $scope.tipos = data.map(tipoJson => new Tipo(tipoJson));
        });
    }

    $scope.seleccionarCiudad = (ciudad) => {
        $scope.ciudadSeleccionada = ciudad;
        $scope.rutaSeleccionada = null;
        $scope.paradas = [];
        $scope.mostrarFormRuta = false;
        $scope.mostrarFormParada = false;
        $scope.cargarRutas(ciudad.id);
    }



    $scope.cargarRutas = (idCiudad) => {
        RutaServicio.listarCiudad(idCiudad).then(data => {
            $scope.rutas = data.map(rutaJson => new Ruta(rutaJson));
        });
    }

    $scope.seleccionarRuta = (ruta) => {
        $scope.rutaSeleccionada = ruta;
        $scope.mostrarFormParada = false;
        $scope.cargarParadas(ruta.id);
    }

    $scope.nuevaRuta = () => {
        $scope.formRuta = {};
        $scope.mostrarFormRuta = true;
    }

    $scope.editarRuta = (ruta) => {
        $scope.formRuta = angular.copy(ruta);
        $scope.mostrarFormRuta = true;
    }

    $scope.guardarRuta = () => {
        var rutaGuardar = new Ruta($scope.formRuta);
        rutaGuardar.ciudad = $scope.ciudadSeleccionada;

        if ($scope.formRuta.id) {
            RutaServicio.modificar(rutaGuardar).then(() => {
                if ($scope.rutaSeleccionada && $scope.rutaSeleccionada.id === rutaGuardar.id) {
                    $scope.rutaSeleccionada = rutaGuardar;
                }
                $scope.cargarRutas($scope.ciudadSeleccionada.id);
            });
        } else {
            RutaServicio.agregar(rutaGuardar).then(() => $scope.cargarRutas($scope.ciudadSeleccionada.id));
        }
        $scope.cancelarRuta();
    }

    $scope.cancelarRuta = () => {
        $scope.formRuta = {};
        $scope.mostrarFormRuta = false;
    }

    $scope.eliminarRuta = (id) => {
        if (confirm("¿Deseas eliminar esta ruta?")) {
            RutaServicio.eliminar(id).then((respuesta) => {
                if (respuesta) {
                    if ($scope.rutaSeleccionada && $scope.rutaSeleccionada.id === id) {
                        $scope.rutaSeleccionada = null;
                        $scope.paradas = [];
                    }
                    $scope.cargarRutas($scope.ciudadSeleccionada.id);
                } else {
                    alert("No se pudo eliminar la ruta")
                }
            });
        }
    }


    $scope.cargarParadas = (idRuta) => {
        ParadaServicio.listarRuta(idRuta).then(data => {
            $scope.paradas = data.map(paradaJson => new Parada(paradaJson));
            $scope.actualizarMapa();
        });
    }

    $scope.nuevaParada = () => {
        $scope.formParada = {orden: $scope.paradas.length + 1};
        $scope.mostrarFormParada = true;
    }

    $scope.editarParada = (parada) => {
        $scope.formParada = angular.copy(parada);
        $scope.mostrarFormParada = true;
    }

    $scope.guardarParada = () => {
        var paradaGuardar = new Parada($scope.formParada);
        paradaGuardar.ruta = $scope.rutaSeleccionada;

        if ($scope.formParada.id) {
            ParadaServicio.modificar(paradaGuardar).then(() => $scope.cargarParadas($scope.rutaSeleccionada.id));
        } else {
            ParadaServicio.agregar(paradaGuardar).then(() => $scope.cargarParadas($scope.rutaSeleccionada.id));
        }
        $scope.cancelarParada();
    }

    $scope.cancelarParada = () => {
        $scope.formParada = {};
        $scope.mostrarFormParada = false;
    }

    $scope.eliminarParada = (id) => {
        if (confirm("¿Deseas eliminar esta parada?")) {
            ParadaServicio.eliminar(id).then((respuesta) => {
                if (respuesta) {
                    $scope.cargarParadas($scope.rutaSeleccionada.id);
                } else {
                    alert("No se pudo eliminar la parada")
                }
            });
        }
    }

   

    $scope.actualizarMapa = () => {
      
        $timeout(() => {
            const contenedorMapa = document.getElementById('mapa-rutas');
            if (!contenedorMapa) return;

          
            if (!miMapa) {
               
                miMapa = L.map('mapa-rutas').setView([6.2442, -75.5812], 13);

               
                L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
                    attribution: '© OpenStreetMap contributors'
                }).addTo(miMapa);
            } else {
               
                marcadores.forEach(m => miMapa.removeLayer(m));
                if (lineaRuta) miMapa.removeLayer(lineaRuta);
                marcadores = [];
            }

            
            miMapa.invalidateSize();

           
            $scope.paradas.forEach(parada => {
                const punto = [parada.latitud, parada.longitud];
                const marcador = L.marker(punto)
                    .addTo(miMapa)
                    .bindPopup(`<b>${parada.orden}. ${parada.nombre}</b><br>${parada.descripcion || ""}`);
                marcadores.push(marcador);
                puntos.push(punto);
            });

           
            if (puntos.length > 0) {
                lineaRuta = L.polyline(puntos, {color: "#0d6efd", dashArray: "8, 8"}).addTo(miMapa);
                miMapa.fitBounds(lineaRuta.getBounds());
            }

        }, 100);
    }

    $scope.inicializar();
});
