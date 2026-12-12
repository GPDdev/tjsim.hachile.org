import { mountUniGun } from './unigun.js';
import { lang } from './i18n.js';
import { checked } from './cloud-save.js';
import { panel } from './views.js';

const messages = {
  zh:['云存档','本机仍会自动保存。手动备份包含角色昵称、游戏进度和结局图鉴。','备份到云端','恢复到本机','删除云存档','尚无备份','将覆盖云端备份。','将替换本机进度，已解锁的结局会合并保留。','只删除云端备份。','存档已变更，请刷新后重试。','操作未完成，请重试。','刷新','已备份','已恢复','已删除','继续吗？'],
  fz:['雲端存檔','本機仍會自動儲存。手動備份包含角色暱稱、遊戲進度和結局圖鑑。','備份至雲端','恢復至本機','刪除雲端存檔','尚無備份','將覆蓋雲端備份。','將取代本機進度，保留已解鎖的結局。','只刪除雲端備份。','存檔已變更，請重新整理。','操作失敗，請重試。','重新整理','已備份','已恢復','已刪除','繼續嗎？'],
  en:['Cloud save','Local autosave stays on. Manual backups include the character name, progress and endings.','Back up','Restore','Delete backup','No backup yet','Replace your cloud backup.','Replace local progress and keep unlocked endings.','Delete only the cloud copy.','Backup changed. Refresh first.','Could not complete the action. Try again.','Refresh','Backed up','Restored','Deleted','Continue?'],
  ja:['クラウドセーブ','端末には自動保存されます。手動バックアップには名前、進行状況と結末が含まれます。','バックアップ','復元','バックアップを削除','未保存','クラウドのデータを上書きします。','端末の進行状況を置き換えます。解放済みの結末は残ります。','クラウドのデータのみ削除します。','データが更新されました。再読み込みしてください。','失敗しました。再試行してください。','再読み込み','保存しました','復元しました','削除しました','続けますか？'],
  ko:['클라우드 저장','기기에는 자동 저장됩니다. 수동 백업에는 이름, 진행 상황과 엔딩이 포함됩니다.','백업','복원','백업 삭제','백업 없음','클라우드 백업을 덮어씁니다.','기기 진행 상황을 교체하고 해금된 엔딩은 유지합니다.','클라우드 백업만 삭제합니다.','백업이 변경되었습니다. 새로고침하세요.','실패했습니다. 다시 시도하세요.','새로고침','백업 완료','복원 완료','삭제 완료','계속할까요?'],
  de:['Cloud-Spielstand','Lokale Autosaves bleiben aktiv. Manuelle Backups enthalten Name, Fortschritt und Enden.','Sichern','Wiederherstellen','Backup löschen','Kein Backup','Cloud-Backup überschreiben.','Lokalen Fortschritt ersetzen. Enden bleiben erhalten.','Nur Cloud-Backup löschen.','Backup geändert. Bitte aktualisieren.','Fehler. Bitte erneut versuchen.','Aktualisieren','Gesichert','Wiederhergestellt','Gelöscht','Fortfahren?'],
  fr:['Sauvegarde en ligne','La sauvegarde locale reste automatique. La copie manuelle inclut le nom, la progression et les fins.','Sauvegarder','Restaurer','Supprimer la copie','Aucune copie','Remplacer la copie en ligne.','Remplacer la progression locale sans perdre les fins débloquées.','Supprimer uniquement la copie en ligne.','Copie modifiée. Actualisez.','Échec. Réessayez.','Actualiser','Sauvegardé','Restauré','Supprimé','Continuer ?'],
  it:['Salvataggio cloud','Il salvataggio locale resta automatico. Il backup manuale include nome, progressi e finali.','Salva','Ripristina','Elimina backup','Nessun backup','Sovrascrivi il backup online.','Sostituisci i progressi locali mantenendo i finali.','Elimina solo la copia online.','Backup modificato. Aggiorna.','Operazione non riuscita. Riprova.','Aggiorna','Salvato','Ripristinato','Eliminato','Continuare?']
};
const m = messages[lang];
export const cloudLabel = m[0];

export function setupCloud({ current, restore, modal, popup, notify }) {
  const bar = document.createElement('div');
  let open = false;
  let busy = false;
  let serial = 0;
  let slot;
  let readFailed = false;
  function status(text) {
    const node = popup.querySelector('.cloud-status');
    if (node) node.textContent = text;
  }
  function render() {
    const area = popup.querySelector('.cloud-actions');
    if (!area) return;
    area.replaceChildren();
    if (!account.user) { status(''); return; }
    status(!slot ? (readFailed ? m[10] : '…') : slot.revision ? new Date(slot.modified).toLocaleString(document.documentElement.lang) : m[5]);
    const add = (key,index,fn,disabled=false) => {
      const b = document.createElement('button');
      b.type='button';
      b.className='pixel';
      b.dataset.cloud=key;
      b.textContent=m[index];
      b.disabled=busy || disabled;
      b.onclick=fn;
      area.append(b);
    };
    add('write',2,()=>transfer('write'),!current().game || !slot);
    add('restore',3,()=>transfer('restore'),!slot?.revision);
    add('clear',4,()=>transfer('clear'),!slot?.revision);
    add('refresh',11,()=>refresh());
  }
  const account = mountUniGun({site:'tjsim',root:bar,lang,onChange() {
    if (open) { slot = null; refresh(); }
  }});
  async function refresh() {
    const ticket=++serial;
    slot=null;
    readFailed=false;
    render();
    if (!account.user) return;
    try {
      const result = await account.request('save',{user:account.user.id,action:'read'});
      if (ticket !== serial || !open) return;
      slot=result;
      render();
    } catch {
      if (ticket===serial) { readFailed=true; render(); }
    }
  }
  async function transfer(action) {
    if (busy || !slot || !account.user) return;
    const user=account.user.id;
    const revision=slot.revision;
    const message = action==='write' ? (revision ? m[6] : m[1]) : action==='restore' ? m[7] : m[8];
    if (!confirm(account.user.name + '\n' + message + '\n' + m[15])) return;
    busy=true;
    render();
    let failed, success;
    try {
      if (action==='restore') {
        const latest=await account.request('save',{user,action:'read'});
        if (latest.revision!==revision) throw Object.assign(Error('Changed'),{status:409});
        if (!open || user!==account.user?.id || !current().title) return;
        restore(checked(latest.data));
      } else {
        const data = action==='write' ? checked(current()) : undefined;
        await account.request('save',{user,action,revision,data});
        await refresh();
      }
      success=m[action==='write'?12:action==='restore'?13:14];
      if (action==='restore') notify(success);
    } catch (e) {
      failed=m[e.status===409 ? 9 : 10];
      if ([401,403,409].includes(e.status)) await account.refresh();
    } finally {
      busy=false;
      render();
      if (failed) status(failed);
      else if (success && slot && account.user?.id===user) {
        status(success+' / '+popup.querySelector('.cloud-status').textContent);
      }
    }
  }
  popup.addEventListener('close',()=>{
    if (!open) return;
    open=false;
    slot=null;
    serial++;
    if (location.hash==='#cloud') history.replaceState(null,'',location.pathname+location.search);
  });
  return function showCloud() {
    if (busy) return;
    open=true;
    history.replaceState(null,'',location.pathname+location.search+'#cloud');
    modal(panel('UniGun / '+m[0],'<div class="cloud"><p></p><div class="cloud-status" role="status"></div><div class="cloud-actions"></div></div>','save'));
    popup.querySelector('.cloud p').textContent=m[1];
    popup.querySelector('.cloud').prepend(bar);
    refresh();
  };
}
