package pe.edu.upc.demosm2.serviceimplements;

import org.springframework.stereotype.Service;
import pe.edu.upc.demosm2.dtos.AsignacionDTOList;
import pe.edu.upc.demosm2.entities.Asignacion;
import pe.edu.upc.demosm2.repositories.IAsignacionDocenteRepository;
import pe.edu.upc.demosm2.serviceinterfaces.IAsignacionDocenteService;

import java.util.List;
import java.util.Optional;

@Service
public class AsignacionServiceImplement implements IAsignacionDocenteService {

    public final IAsignacionDocenteRepository aR;

    public AsignacionServiceImplement(IAsignacionDocenteRepository aR) {
        this.aR = aR;
    }

    @Override
    public void insert(Asignacion d) {
        aR.save(d);
    }

    @Override
    public List<Asignacion> list() {
        return aR.findAll();
    }

    @Override
    public Optional<Asignacion> listId(Long id) {
        return aR.findById(id);
    }

    @Override
    public void update(Asignacion aD) {
        aR.save(aD);
    }

    @Override
    public void delete(Long id) {
        aR.deleteById(id);
    }

    @Override
    public List<Asignacion> ObtenerPorRangoHoras(Long hora_min, Long hora_max) {
        return aR.findByHorasSemanalesIsBetween(hora_min,hora_max);
    }
    public java.util.List<Object[]> pagina(String texto,int limite,int desplazamiento) {return aR.pagina(texto,limite,desplazamiento);}
    public long contarPagina(String texto) {return aR.contarPagina(texto);}

    @Override
    public long contarConflictos(Long idColegio, Long idCurso, Long idPeriodo, String aula, Long excluir) {
        return aR.contarConflictos(idColegio, idCurso, idPeriodo, aula, excluir);
    }
}
