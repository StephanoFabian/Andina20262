package pe.edu.upc.demosm2.repositories;
import org.springframework.data.repository.query.Param;
import org.springframework.data.jpa.repository.Query;

import org.springframework.data.jpa.repository.JpaRepository;
import pe.edu.upc.demosm2.dtos.AsignacionDTOList;
import pe.edu.upc.demosm2.entities.Asignacion;

import java.util.List;

public interface IAsignacionDocenteRepository extends JpaRepository<Asignacion,Long> {
public List<Asignacion> findByHorasSemanalesIsBetween(Long hora_min, Long hora_max);

    // HU07: ¿el curso ya tiene docente en esa aula, colegio y periodo? (sin contar la asignación que se edita)
    @Query(value = """
            SELECT COUNT(*) FROM asignacion_docente
            WHERE id_colegio = :idColegio AND id_curso = :idCurso AND id_periodo = :idPeriodo
              AND UPPER(TRIM(nombre_colegio)) = UPPER(TRIM(:aula)) AND id_asignacion <> :excluir
            """, nativeQuery = true)
    long contarConflictos(@Param("idColegio") Long idColegio, @Param("idCurso") Long idCurso, @Param("idPeriodo") Long idPeriodo,
                          @Param("aula") String aula, @Param("excluir") Long excluir);
    @Query(value="SELECT t.id_asignacion,t.nombre_colegio,t.id_curso,t.id_periodo,t.id_persona,t.id_colegio,t.modalidad,t.horas_semanales FROM asignacion_docente t WHERE (:texto = '%' OR LOWER(t.nombre_colegio) LIKE :texto ESCAPE '!' OR LOWER(t.modalidad) LIKE :texto ESCAPE '!') ORDER BY t.id_asignacion LIMIT :limite OFFSET :desplazamiento",nativeQuery=true)
    java.util.List<Object[]> pagina(@Param("texto") String texto,@Param("limite") int limite,@Param("desplazamiento") int desplazamiento);
    @Query(value="SELECT COUNT(*) FROM asignacion_docente t WHERE (:texto = '%' OR LOWER(t.nombre_colegio) LIKE :texto ESCAPE '!' OR LOWER(t.modalidad) LIKE :texto ESCAPE '!')",nativeQuery=true)
    long contarPagina(@Param("texto") String texto);
}
