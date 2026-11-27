import clsx from 'clsx';
import styles from './alert.module.css';
import Alert from '@mui/material/Alert';


export const Alertt = ( { message , status} ) => {
  const cls = clsx(styles.alert, styles[status] , {
    [styles.success]: status === 'success',
    [styles.error]: status === 'error',
    [styles.warning]: status === 'warning',
    [styles.info]: status === 'info'
    
  });
  return (
    <>
    <Alert severity={status}>{message}</Alert>
    </>
  )
}
