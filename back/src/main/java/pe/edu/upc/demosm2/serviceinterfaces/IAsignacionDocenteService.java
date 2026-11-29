package pe.edu.upc.demosm2.serviceinterfaces;

import pe.edu.upc.demosm2.dtos.AsignacionDTOList;
import pe.edu.upc.demosm2.entities.Asignacion;
import pe.edu.upc.demosm2.entities.Curso;

import java.util.List;
import java.util.Optional;

public interface IAsignacionDocenteService {
    public void insert(Asignacion d);
    public List<Asignacion> list();
    public Optional<Asignacion> listId(Long id);
    public void update(Asignacion aD);
    public void delete(Long id);
    public List<Asignacion> ObtenerPorRangoHoras(Long hora_min, Long hora_max);
    java.util.List<Object[]> pagina(String texto,int limite,int desplazamiento);
    long contarPagina(String texto);
    public long contarConflictos(Long idColegio, Long idCurso, Long idPeriodo, String aula, Long excluir);
}
