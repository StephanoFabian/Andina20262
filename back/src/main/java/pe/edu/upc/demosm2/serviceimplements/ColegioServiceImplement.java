package pe.edu.upc.demosm2.serviceimplements;

import pe.edu.upc.demosm2.entities.Colegio;
import pe.edu.upc.demosm2.repositories.IColegioRepository;
import pe.edu.upc.demosm2.serviceinterfaces.ColegioServiceInterface;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class ColegioServiceImplement implements ColegioServiceInterface {

    public final IColegioRepository ICR;

    public ColegioServiceImplement(IColegioRepository ICR) {
        this.ICR = ICR;
    }

    @Override
    public List<Colegio> list(){return ICR.findAll();}
    @Override
    public void insert(Colegio c){ICR.save(c);}
    @Override
    public Optional<Colegio> listId(Long id){return ICR.findById(id);}
    @Override
    public void delete(Long id){ICR.deleteById(id);}
    @Override
    public List<Object[]> incidenciasPorColegio(String departamento) {
        return ICR.incidenciasPorColegio(departamento);
    }

    public java.util.List<Object[]> pagina(String texto,int limite,int desplazamiento) {return ICR.pagina(texto,limite,desplazamiento);}
    public long contarPagina(String texto) {return ICR.contarPagina(texto);}

    // HU06: umbral de conectividad para clases no presenciales (application.properties)
    @org.springframework.beans.factory.annotation.Value("${andina.conectividad.bajada-minima-mbps:2.0}")
    private double bajadaMinimaMbps;

    @org.springframework.beans.factory.annotation.Value("${andina.conectividad.subida-minima-mbps:1.0}")
    private double subidaMinimaMbps;

    // La entidad Colegio ya no guarda velocidadBajadaMbps/velocidadSubidaMbps (se quitaron el 21-nov),
    // así que no hay dato que comparar: no se bloquea. Si se vuelven a agregar esas columnas,
    // aquí va: bajada >= bajadaMinimaMbps && subida >= subidaMinimaMbps.
    @Override
    public boolean cumpleConectividadMinima(Colegio c) {
        return c != null;
    }

    @Override
    public double getBajadaMinimaMbps() {
        return bajadaMinimaMbps;
    }

    @Override
    public double getSubidaMinimaMbps() {
        return subidaMinimaMbps;
    }
}
