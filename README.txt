ブロックことばラボ｜使い方

このフォルダーには、サイトのHTML・CSS・JavaScript・画像が入っています。
現在公開中のサイト（バージョン21）をもとに、GitHub Pagesで使える形にまとめたものです。
ChatGPTへのログインや専用サーバー、インストール作業は必要ありません。

【1. VS Codeで確認する】
1. ZIPを右クリックし、「すべて展開」で解凍します。
2. VS Codeで「ファイル」→「フォルダーを開く」を選び、解凍したフォルダーを開きます。
3. index.html が見えることを確認します。
4. Live Server拡張機能を使っている場合は、index.htmlを開き、右下の「Go Live」を押します。
   ブラウザが開き、サイトを確認できます。
   Live Serverがない場合は、解凍したフォルダーのindex.htmlをブラウザで直接開いて確認できます。

【2. GitHub Pagesで公開する】
1. GitHubで新しいリポジトリを作ります。
2. 解凍したフォルダー「の中身」を、index.htmlが一番上の階層に見えるようにアップロードします。
   CSS、JavaScript、accio-logo.png、.nojekyll も一緒にアップロードしてください。
   ZIPファイルそのものや、フォルダーごと一段深い階層にアップロードしないでください。
3. リポジトリの Settings → Pages を開きます。
4. Build and deployment の Source で「Deploy from a branch」を選びます。
5. Branch で main と / (root) を選び、Save を押します。
6. 数分後、Pages画面に表示される公開URLを開きます。
   リポジトリの公開設定とGitHubプランにより、Pagesの利用条件は異なります。

【お気に入りと設定について】
お気に入りや文字の大きさなどは、使っているブラウザ内に保存されます。
ブラウザや端末を変更した場合、あるいは元のサイトからGitHub Pagesへ移った場合は、
保存内容は自動では引き継がれません。ブラウザのデータを削除すると消えることがあります。

【ファイルについて】
index.html：サイトの入口
.css：見た目
.js：教材の動き
accio-logo.png：アクシオのロゴ
.nojekyll：GitHub Pages用の設定ファイル（隠しファイルとして表示される場合があります）
README.txt：この説明書

元のSites版とは別のサイトになります。このZIPを編集・公開しても元のSites版は変わりません。

【キャラクターとフォントについて】
chars.js：わくわくパソコンと同じ、ねこ・いぬ・うさぎのイラスト
chars.css：イラストの大きさと、フォントの指定
fonts.css と fonts フォルダー：丸ゴシック「Zen Maru Gothic」（SIL Open Font License）

【公開用の追加ファイル】
favicon.svg・favicon-32.png・apple-touch-icon.png：ブラウザのタブやホーム画面に出る、ねこのアイコン
.nojekyll：空のファイルです。そのままアップロードしてください。
